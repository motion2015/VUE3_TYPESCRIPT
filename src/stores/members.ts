import { defineStore } from 'pinia';
import type { Member } from '@/interfaces';

interface State {
  memberList: Map<number, Member>;
}

export const useMemberStore = defineStore('member', {
  state: (): State => ({
    memberList: new Map<number, Member>(),
  }),
  getters: {},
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
    },
  },
});
