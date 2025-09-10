export interface CreateQuestion {
  content: string;
  title: string;
}
export interface CreateAnswer {
  content: string;
  title: string;
  to: string;
}

export type Models = {
  ['User']: {
    id: {
      args: Record<string, never>;
    };
    createdAt: {
      args: Record<string, never>;
    };
    updatedAt: {
      args: Record<string, never>;
    };
    username: {
      args: Record<string, never>;
    };
  };
  ['AuthPayload']: {
    token: {
      args: Record<string, never>;
    };
    user: {
      args: Record<string, never>;
    };
  };
  ['Authenticate']: {
    register: {
      args: {
        username: string;
        password: string;
      };
    };
    login: {
      args: {
        username: string;
        password: string;
      };
    };
  };
  ['Question']: {
    id: {
      args: Record<string, never>;
    };
    createdAt: {
      args: Record<string, never>;
    };
    updatedAt: {
      args: Record<string, never>;
    };
    user: {
      args: Record<string, never>;
    };
    content: {
      args: Record<string, never>;
    };
    answers: {
      args: Record<string, never>;
    };
    title: {
      args: Record<string, never>;
    };
  };
  ['Answer']: {
    id: {
      args: Record<string, never>;
    };
    createdAt: {
      args: Record<string, never>;
    };
    updatedAt: {
      args: Record<string, never>;
    };
    user: {
      args: Record<string, never>;
    };
    content: {
      args: Record<string, never>;
    };
    answers: {
      args: Record<string, never>;
    };
    to: {
      args: Record<string, never>;
    };
  };
  ['Interaction']: {
    postQuestion: {
      args: {
        createQuestion: CreateQuestion;
      };
    };
    postAnswer: {
      args: {
        createAnswer: CreateAnswer;
      };
    };
    vote: {
      args: {
        id: unknown;
      };
    };
  };
  ['SearchResult']: {
    question: {
      args: Record<string, never>;
    };
    bestAnswer: {
      args: Record<string, never>;
    };
  };
  ['Query']: {
    whoami: {
      args: Record<string, never>;
    };
    search: {
      args: {
        query: string;
      };
    };
  };
  ['Mutation']: {
    auth: {
      args: Record<string, never>;
    };
  };
};

export type Directives = unknown;

export interface WithId {
  id: unknown;
}
export interface WithDates {
  createdAt: string;
  updatedAt: string;
}
export interface WithUser {
  user: User;
}
export interface Message {
  id: unknown;
  createdAt: string;
  updatedAt: string;
  user: User;
  content: string;
  answers: Array<Answer>;
}

export type QuestionOrAnswer = Question | Answer;

export type Scalars = unknown;

export interface User {
  id: unknown;
  createdAt: string;
  updatedAt: string;
  username: string;
}
export interface AuthPayload {
  token: string;
  user: User;
}
export interface Authenticate {
  register: AuthPayload;
  login: AuthPayload;
}
export interface Question {
  id: unknown;
  createdAt: string;
  updatedAt: string;
  user: User;
  content: string;
  answers: Array<Answer>;
  title: string;
}
export interface Answer {
  id: unknown;
  createdAt: string;
  updatedAt: string;
  user: User;
  content: string;
  answers: Array<Answer>;
  to?: QuestionOrAnswer | undefined;
}
export interface Interaction {
  postQuestion: string;
  postAnswer?: string | undefined;
  vote?: number | undefined;
}
export interface SearchResult {
  question: Question;
  bestAnswer: Answer;
}
export interface Query {
  whoami: User;
  search: Array<SearchResult>;
}
export interface Mutation {
  auth?: Authenticate | undefined;
}
