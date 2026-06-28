import { ICONS } from "@/constants/icons";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import React from "react";

interface QuestionItemProps {
  title: string;
  subTitle?: string;
}

export const QuestionAnswerItem = ({ title, subTitle }: QuestionItemProps) => {
  return (
    <div className="flex items-start gap-5">
      <div className="size-11 bg-[#019CE3] rounded-full flex items-center justify-center flex-shrink-0">
        <ICONS.QuestionMark className="text-gray-50 size-7" />
      </div>

      <div className="space-y-1 w-full">
        <Accordion className="!bg-gray-50">
          <AccordionSummary
            expandIcon={<ICONS.ChevronDown />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span">{title}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>{subTitle}</Typography>
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  );
};
