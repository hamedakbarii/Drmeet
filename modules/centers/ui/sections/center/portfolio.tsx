import { customAxios } from "@/config/interceptor";
import React, { useEffect } from "react";

export default function Portfolio() {
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await customAxios.get("");
    console.log("res", res?.data);

    return res?.data;
  };

  return <div>Portfolio</div>;
}
