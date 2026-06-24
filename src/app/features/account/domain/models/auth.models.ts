export interface LoginCommand {
  email?: string | null;
  password?: string | null;
  role?: string | null;
}

export interface RegisterCommand {
  displayName?: string | null;
  email?: string | null;
  password?: string | null;
  role?: string | null;
}

export interface UserResponseDto {
  id?: string | null;
  displayName?: string | null;
  userName?: string | null;
  email?: string | null;
}
