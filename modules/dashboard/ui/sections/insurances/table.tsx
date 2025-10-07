import { getUserType } from "@/app/_actions/getUserType";

import { AdminTable } from "./admin/adminTable";
import { CenterTable } from "./center/centerTable";

import { User } from "@/constants/enums/user";

export const Table = async () => {
  const userType = await getUserType();

  switch (userType) {
    case User.Admin:
      return (
        <div className="h-11/12">
          <AdminTable />
        </div>
      );

    case User.Center:
      return <CenterTable />;

    default:
      return null;
  }
};
