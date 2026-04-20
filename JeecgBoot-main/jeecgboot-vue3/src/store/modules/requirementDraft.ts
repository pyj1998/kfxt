import { defineStore } from 'pinia';

interface RequirementDraftState {
  draft: Record<string, any>;
  savedAt: number;
}

export const useRequirementDraftStore = defineStore({
  id: 'requirement-draft',
  state: (): RequirementDraftState => ({
    draft: {},
    savedAt: 0,
  }),
  actions: {
    setDraft(payload: Record<string, any>) {
      this.draft = payload;
      this.savedAt = Date.now();
    },
    clearDraft() {
      this.draft = {};
      this.savedAt = 0;
    },
  },
});
