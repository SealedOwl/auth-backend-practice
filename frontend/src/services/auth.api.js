import commonAPI from "./commonAPI";
import SERVER_URL from "./serverURL";

export const registerUserAPI = async (reqBody) => {
	return await commonAPI("post", `${SERVER_URL}/api/auth/register`, reqBody);
};

export const loginUserAPI = async (reqBody) => {
	return await commonAPI("post", `${SERVER_URL}/api/auth/login`, reqBody);
};

export const getMeAPI = async (token) => {
	return await commonAPI(
		"get",
		`${SERVER_URL}/api/auth/me`,
		{},
		{
			Authorization: `Bearer ${token}`,
		}
	);
};
