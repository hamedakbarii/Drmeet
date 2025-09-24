export const getLoggedInUser = async () => {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_APP_URL + "api/auth", {
      method: "GET",
      credentials: "include",
    });

    const token: { token: string; expireDate: Date } = await res.json();

    return token;
  } catch (error) {
    console.log(error);
  }
};
