import axios from "axios";
import { IResBase } from "@/config/interceptor";
import { GetDoctorParams, GetDoctorResponse } from "./interface/IDoctor";

const get = async (params: GetDoctorParams) => {
  const res = await axios.get<IResBase<GetDoctorResponse[]>>(
    "/Doctor/GetDoctors",
    {
      params,
    }
  );

  return res.data;
};

const DoctorServices = {
  get,
};

export default DoctorServices;
