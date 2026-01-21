// "use client";

// import OTPInput, { OTPInputProps } from "react-otp-input";
// import Box from "@mui/material/Box";

// import { TextFieldUI } from "./textFieldUI";

// export interface OtpInputUIProps
//   extends Omit<OTPInputProps, "renderInput" | "numInputs"> {
//   label?: string;
//   disabled?: boolean;
//   length?: number;
//   error?: boolean;
//   helperText?: string;
// }

// export const OtpInputUI = ({
//   value,
//   onChange,
//   label,
//   length = 4,
//   disabled = false,
//   error = false,
//   helperText,
//   autoFocus = true,
//   ...props
// }: OtpInputUIProps) => {
//   return (
//     <Box>
//       <OTPInput
//         {...props}
//         value={value}
//         onChange={onChange}
//         numInputs={length}
//         shouldAutoFocus={autoFocus}
//         isDisabled={disabled}
//         inputType="number"
//         renderInput={(props, index) => (
//           <TextFieldUI
//             {...props}
//             key={index}
//             label={label}
//             error={error}
//             disabled={disabled}
//             variant="outlined"
//             slotProps={{
//               htmlInput: {
//                 ...props.inputProps,
//                 inputMode: "numeric",
//                 pattern: "[0-9]*",
//                 maxLength: 1,
//                 style: {
//                   textAlign: "center",
//                   fontSize: "1.25rem",
//                   padding: "10px",
//                 },
//               },
//             }}
//             sx={{
//               width: 56,
//               "& .MuiOutlinedInput-root": {
//                 borderRadius: 2,
//               },
//             }}
//           />
//         )}
//         containerStyle={{
//           display: "flex",
//           gap: "8px",
//           justifyContent: "center",
//         }}
//       />

//       {helperText && (
//         <Box
//           mt={1}
//           textAlign="center"
//           color={error ? "error.main" : "text.secondary"}
//           fontSize="0.875rem"
//         >
//           {helperText}
//         </Box>
//       )}
//     </Box>
//   );
// };
