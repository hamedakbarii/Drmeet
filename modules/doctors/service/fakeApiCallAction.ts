"use server";
// TODO: This function is only for test remove it when deployin

import { wait } from "@/lib/wait";

import { FakeApiCallResponse } from "./interface/IDoctor";

const fakeApiCall = async (message: string) => {
  const response: FakeApiCallResponse = { message: null, errors: null };

  await wait(2000);

  response.message = "عملیات با موفقیت انجام شد!";

  return response;
};

export { fakeApiCall };
