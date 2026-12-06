import { defineStore } from 'pinia';
import type { Member } from '@/interfaces';

interface State {
  memberList: Map<number, Member>;
}

// 새 회원은 아직 id가 null일 수 있지만, IndexedDB의 keyPath에는 null을 쓸 수 없어 저장 직전에 숫자로 확정합니다.
type PersistedMember = Omit<Member, 'id'> & { id: number };

// 브라우저 저장소의 값은 타입이 보장되지 않으므로, 필드와 자료형을 검사한 뒤에만 회원 데이터로 취급합니다.
const isPersistedMember = (value: unknown): value is PersistedMember => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const member = value as Record<string, unknown>;
  return (
    typeof member.id === 'number' &&
    typeof member.name === 'string' &&
    typeof member.email === 'string' &&
    typeof member.points === 'number' &&
    (member.note === undefined || typeof member.note === 'string')
  );
};

// 이전 sessionStorage 형식인 [id, 회원정보] 배열을 읽어 IndexedDB 레코드 형식으로 변환합니다.
const parseLegacyMemberList = (serialized: string): PersistedMember[] => {
  const entries: unknown = JSON.parse(serialized);
  if (!Array.isArray(entries)) {
    throw new TypeError('Stored member list must be an array of entries.');
  }

  const members: PersistedMember[] = [];
  for (const entry of entries) {
    if (
      !Array.isArray(entry) ||
      entry.length !== 2 ||
      typeof entry[0] !== 'number' ||
      !isPersistedMember(entry[1]) ||
      entry[0] !== entry[1].id
    ) {
      throw new TypeError('Stored member list contains an invalid entry.');
    }

    members.push(entry[1]);
  }

  return members;
};

// 데이터베이스와 object store 이름은 앱을 다시 실행해도 동일해야 기존 데이터를 찾을 수 있습니다.
const databaseName = 'vue3-typescript';
const objectStoreName = 'members';

// 데이터베이스를 엽니다. 최초 생성 또는 버전 변경 시 object store가 없으면 id를 기본 키로 생성합니다.
const openDatabase = (): Promise<IDBDatabase> =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(objectStoreName)) {
        database.createObjectStore(objectStoreName, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      reject(request.error ?? new Error('Could not open the member database.'));
    };
  });

// 개별 요청의 성공만으로는 트랜잭션 전체가 저장됐다고 볼 수 없습니다.
// oncomplete까지 기다려야 모든 읽기/쓰기 작업이 정상 완료된 뒤 다음 단계로 진행합니다.
const transactionComplete = (transaction: IDBTransaction): Promise<void> =>
  new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => {
      reject(
        transaction.error ?? new Error('The database transaction failed.'),
      );
    };
    transaction.onabort = () => {
      reject(
        transaction.error ?? new Error('The database transaction was aborted.'),
      );
    };
  });

// IndexedDB 요청은 이벤트 방식이므로, 결과와 오류를 Promise로 바꿔 async/await에서 사용할 수 있게 합니다.
const requestResult = <T>(request: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      reject(request.error ?? new Error('The database request failed.'));
    };
  });

// 읽기 전용 트랜잭션으로 모든 회원을 가져옵니다. 성공하거나 실패하면 DB 연결을 닫습니다.
const readAllMembers = async (): Promise<unknown[]> => {
  const database = await openDatabase();
  try {
    const transaction = database.transaction(objectStoreName, 'readonly');
    const [members] = await Promise.all([
      requestResult(transaction.objectStore(objectStoreName).getAll()),
      transactionComplete(transaction),
    ]);
    return members;
  } finally {
    database.close();
  }
};

// 회원 레코드들을 하나의 쓰기 트랜잭션으로 저장합니다. 실패하면 일부만 저장된 상태로 진행하지 않습니다.
const writeMembers = async (members: PersistedMember[]): Promise<void> => {
  const database = await openDatabase();
  try {
    const transaction = database.transaction(objectStoreName, 'readwrite');
    const completed = transactionComplete(transaction);
    const objectStore = transaction.objectStore(objectStoreName);
    for (const member of members) {
      objectStore.put(member);
    }
    await completed;
  } finally {
    database.close();
  }
};

export const useMemberStore = defineStore('member', {
  state: (): State => ({
    memberList: new Map<number, Member>(),
  }),
  getters: {
    getById: (state) => {
      return (id: number): Member | undefined => {
        return state.memberList.get(id);
      };
    },
    isMemberListEmpty: (state): boolean => {
      return state.memberList.size === 0;
    },
  },
  actions: {
    // 빠진 샘플 회원만 IndexedDB에 추가하고 Pinia 상태에도 반영합니다.
    async initList(): Promise<void> {
      const members: PersistedMember[] = [
        {
          id: 34566,
          name: 'John Doe',
          email: 'bow@example.com',
          points: 100,
          note: 'This is a note for John Doe.',
        },
        {
          id: 34567,
          name: '철수',
          email: 'mue@example.com',
          points: 53,
        },
      ];
      const missingMembers = members.filter(
        (member) => !this.memberList.has(member.id),
      );
      if (missingMembers.length === 0) {
        return;
      }

      await writeMembers(missingMembers);
      for (const member of missingMembers) {
        this.memberList.set(member.id, member);
      }
    },
    // id가 없는 회원은 사용 가능한 숫자를 부여합니다. DB 저장에 성공한 뒤 Pinia를 갱신해 저장 실패 데이터가 화면에 보이지 않게 합니다.
    async addMember(member: Member): Promise<void> {
      let id = member.id;
      if (id === null) {
        id = 1;
        while (this.memberList.has(id)) {
          id++;
        }
      }
      const persistedMember: PersistedMember = { ...member, id };
      await writeMembers([persistedMember]);
      this.memberList.set(id, persistedMember);
    },
    // IndexedDB에서 회원을 읽습니다. 데이터가 없으면 이전 sessionStorage를 복원하고,
    // 이전 데이터도 없으면 샘플 목록을 최초 데이터로 저장합니다.
    async prepareMemberList(): Promise<void> {
      let storedMembers = await readAllMembers();
      if (storedMembers.length === 0) {
        const legacyData = sessionStorage.getItem('memberList');
        if (legacyData !== null) {
          const legacyMembers = parseLegacyMemberList(legacyData);
          if (legacyMembers.length > 0) {
            await writeMembers(legacyMembers);
            storedMembers = legacyMembers;
          }
          sessionStorage.removeItem('memberList');
        }
      }

      const members = storedMembers.map((member) => {
        if (!isPersistedMember(member)) {
          throw new TypeError(
            'The member database contains an invalid record.',
          );
        }
        return member;
      });
      this.memberList = new Map(members.map((member) => [member.id, member]));
      await this.initList();
    },
  },
});
