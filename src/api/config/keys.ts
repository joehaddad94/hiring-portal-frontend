export const buildStudentKey = (filter: string = ''): string => 'students' + filter;
export const CURRENT_USER_KEY: string = 'current-user';
export const FAVORITE_KEY: string = "favorites";

export const MUTATION_KEYS = {
  LOGIN_USER: "postLogin",
  POST_FAVORITE: 'postFavorite',
  DELETE_FAVORITE: 'deleteFavorite'
} as const;

export type MutationKeyType = typeof MUTATION_KEYS[keyof typeof MUTATION_KEYS];
