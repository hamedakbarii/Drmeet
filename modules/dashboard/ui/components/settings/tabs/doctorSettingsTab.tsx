import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { AppointmentType } from "@/constants/enums";
import { Checkbox, FormControlLabel } from "@mui/material";
import { Controller } from "react-hook-form";

const DoctorSettingsTab = ({
  control,
  isPending,
  doctorsListOptions,
  loadCenterDoctors,
}: {
  control: any;
  isPending: boolean;
  doctorsListOptions: any[];
  loadCenterDoctors: any;
}) => {
  return (
    <div className="space-y-6">
      <Controller
        control={control}
        name="appointmentType"
        render={({ field }) => (
          <FormControlLabel
            disabled={isPending}
            label="استفاده از نوبت دهی پارسیزطب"
            control={
              <Checkbox
                checked={field.value === AppointmentType.ParsizTeb}
                onChange={(e, checked) =>
                  field.onChange(
                    checked
                      ? AppointmentType.ParsizTeb
                      : AppointmentType.DrMeet,
                  )
                }
              />
            }
          />
        )}
      />
      <Controller
        control={control}
        name="defaultDoctor"
        render={({ field }) => (
          <AutocompleteCustom
            {...field}
            label="پزشک پیش فرض"
            selectOption={doctorsListOptions}
            onLoadMore={loadCenterDoctors}
          />
        )}
      />
    </div>
  );
};

export default DoctorSettingsTab;
