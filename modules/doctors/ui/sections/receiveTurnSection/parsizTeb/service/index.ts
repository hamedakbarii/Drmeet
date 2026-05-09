// service.ts
export interface IDepartment {
  id: number;
  title: string;
  type: number;
  typeName: string;
}

export const getDepartments = async (
  centerId: number,
  signal?: AbortSignal,
) => {
  try {
    const response = await fetch(
      `http://api.drmeet.ir/api/Appointment/GetDepartment?CenterId=${centerId}`,
      { signal },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data as IDepartment[];
  } catch (error) {
    console.error("Error fetching departments:", error);
    return [];
  }
};
