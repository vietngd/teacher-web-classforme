export interface IEvent {
  id: string;
  name: string;
  type: string;
  category: string;
  description: string;
  ownerUai: string;
  startAt: string;
  endAt: any;
  refId: string;
  confirmation: {
    confirmationStatus: string;
    reason: string | null;
  };
  refData: {
    clazz: {
      id: number;
      name: string;
      numLessons: number;
      type: string;
    };
    lesson: {
      id: number;
      name: string;
      index: number;
    };
    assignment: {
      id: number;
      name: string;
      endAt: string;
    };
  };
}
