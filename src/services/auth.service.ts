import { authClient } from "../lib/auth-client";

export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  try {
    const response = await authClient.signUp.email({
      name,
      email,
      password,
    });

    if (response.error) {
      return {
        success: false,
        error: response.error.message,
      };
    }
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.",
    };
  }
}

export async function loginUser(email: string, password: string) {
    try {
        const response = await authClient.signIn.email({
            email,
            password,
        });

        if (response.error) {
            return{
                success:false,
                error:response.error.message
            }
        }
        return {
            success:true,
            data:response.data
        }
}catch (error) {
        return {
            success: false,
            error:
                error instanceof Error
                    ? error.message
                    : "An unexpected error occurred.",
        };
    }
}
export async function logoutUser() {
    try {
        const response = await authClient.signOut();
        
        if (response.error) {
            return{
                success:false,
                error:response.error.message
            }
        }
        return {
            success:true,
            data:response.data
        }
}catch (error) {
        return {
            success: false,
            error:
                error instanceof Error
                    ? error.message
                    : "An unexpected error occurred.",
        };
    }
}