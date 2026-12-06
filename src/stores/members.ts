import { defineStore } from 'pinia';
import type { Member } from '@/interfaces';

interface State {
  memberList: Map<number, Member>;
}

const isMember = (value: unknown): value is Member => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const member = value as Record<string, unknown>;
  return (
    (typeof member.id === 'number' || member.id === null) &&
    typeof member.name === 'string' &&
    typeof member.email === 'string' &&
    typeof member.points === 'number' &&
    (member.note === undefined || typeof member.note === 'string')
  );
};

const parseMemberList = (value: unknown): Map<number, Member> => {
  if (!Array.isArray(value)) {
    throw new TypeError('Stored member list must be an array of entries.');
  }

  const memberList = new Map<number, Member>();
  for (const entry of value) {
    if (
      !Array.isArray(entry) ||
      entry.length !== 2 ||
      typeof entry[0] !== 'number' ||
      !isMember(entry[1])
    ) {
      throw new TypeError('Stored member list contains an invalid entry.');
    }

    memberList.set(entry[0], entry[1]);
  }

  return memberList;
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
    initList(): void {
      this.memberList.set(34566, {
        id: 34566,
        name: 'John Doe',
        email: 'bow@example.com',
        points: 100,
        note: 'This is a note for John Doe.',
      });
      this.memberList.set(34567, {
        id: 34567,
        name: '철수',
        email: 'mue@example.com',
        points: 53,
      });
      this.saveMemberList();
    },
    addMember(member: Member): void {
      if (member.id === null) {
        const newId = this.memberList.size + 1;
        member.id = newId;
      }
      this.memberList.set(member.id, { ...member });
      this.saveMemberList();
    },
    prepareMemberList(): void {
      const storedMemberList = sessionStorage.getItem('memberList');
      if (storedMemberList === null) {
        //this.initList();
        return;
      }

      this.memberList = parseMemberList(JSON.parse(storedMemberList));
    },
    saveMemberList(): void {
      const entries = Array.from(this.memberList.entries());
      sessionStorage.setItem('memberList', JSON.stringify(entries));
    },
  },
});
