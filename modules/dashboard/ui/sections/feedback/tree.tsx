"use client";

import { useEffect } from "react";
import moment from "jalali-moment";
import Box from "@mui/material/Box";
import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { TreeItem } from "@mui/x-tree-view/TreeItem";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  deleteFeedback,
  toggleFeedbackStatus,
} from "@/modules/dashboard/services";

import { useConfirm } from "@/common/ui/confirmUI";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ToggleButton } from "@/common/ui/toggleButton";

import { useFeedbackCtx } from "../../context/feedback";
import { getFeedbackSender } from "./sender";

import { ICONS } from "@/constants/icons";
import { IGetFeedBackResponse } from "@/modules/dashboard/services/models/IGetFeedBackResponse";

export const Tree = () => {
  const {
    states: { feedbackList, pageNumber },
    handlers: { getFeedbackList },
  } = useFeedbackCtx();

  useEffect(() => {
    getFeedbackList();
  }, [pageNumber]);

  if (!feedbackList) return null;

  return (
    <Box sx={{ minHeight: 352, minWidth: 250 }}>
      <SimpleTreeView>
        {feedbackList.list.map((item, index) => (
          <TreeItemRender key={index} item={item} />
        ))}
      </SimpleTreeView>
    </Box>
  );
};

const TreeItemRender = ({
  item,
}: {
  item: IGetFeedBackResponse["list"][number];
}) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    actions: { setSelectedFeedback, setActions },
    handlers: { getFeedbackList },
  } = useFeedbackCtx();
  const confirm = useConfirm();

  const sender = getFeedbackSender(item);
  const createDate = item.createDate
    ? moment(item.createDate).format("jYYYY/jMM/jDD - HH:mm")
    : undefined;

  const { isPending: IsDeletingQuestion, onSubmit: onDeleteQuestion } =
    useAbortableCall(
      async (id: number, { signal }) => {
        if (!workPlace || !workPlace.centerId) {
          console.error(
            "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
          );
          return null;
        }

        const { centerId } = workPlace;

        const res = await deleteFeedback(
          {
            centerId,
            feedbackId: id,
          },
          { signal }
        );
        if (!res) return null;

        const { message } = res;

        return message;
      },
      async (message) => {
        toast.success(message);
        await getFeedbackList();
      },
      (error) => console.log("ERROR_IN_SUBMITTING_DELETE_QA", error)
    );
  const { onSubmit: onToggleStatus } = useAbortableCall(
    async (values: { id: number; status: boolean }, { signal }) => {
      if (!workPlace || !workPlace.centerId) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
        return null;
      }

      const { centerId } = workPlace;

      const res = await toggleFeedbackStatus(
        {
          centerId,
          feedbackId: values.id,
          status: values.status,
        },
        { signal }
      );
      if (!res) return null;

      const { message } = res;

      return message;
    },
    async (message) => {
      toast.success(message);
      await getFeedbackList();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_DELETE_QA", error)
  );

  const handleDeleteQuestion = async (qId: number) => {
    await confirm({
      description: "آیا از حذف این سوال مطمئنید؟",
    }).then(() => onDeleteQuestion(qId));
  };

  const handleToggle = async (qaId: number, status: boolean) => {
    await onToggleStatus({
      id: qaId,
      status,
    });
  };

  return (
    <TreeItem
      key={item.id}
      itemId={item.text + item.id}
      label={
        <div className="flex items-center justify-between gap-3 py-1">
          <div className="min-w-0 flex-1">
            <p className="text-gray-600">{item.text}</p>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-500">
              <span className="inline-flex items-center gap-1">
                <ICONS.User className="size-3.5" />
                {sender.name ?? "کاربر مهمان"}
              </span>

              {sender.mobile && (
                <span
                  dir="ltr"
                  className="inline-flex items-center gap-1"
                >
                  <ICONS.Call className="size-3.5" />
                  {sender.mobile}
                </span>
              )}

              {sender.nationalCode && (
                <span
                  dir="ltr"
                  className="inline-flex items-center gap-1"
                >
                  <ICONS.IdCard className="size-3.5" />
                  {sender.nationalCode}
                </span>
              )}

              {createDate && (
                <span className="inline-flex items-center gap-1">
                  <ICONS.Clock className="size-3.5" />
                  {createDate}
                </span>
              )}

              {item.type && (
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-blue-600">
                  {item.type}
                </span>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <TooltipUI title="افزودن">
              <ButtonUI
                disabled={IsDeletingQuestion}
                className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  setSelectedFeedback(item);
                  setActions((prev) => ({
                    ...prev,
                    add: true,
                  }));
                }}
              >
                <ICONS.Add className="text-green-600 size-5 cursor-pointer" />
              </ButtonUI>
            </TooltipUI>
            <TooltipUI title="حذف">
              <ButtonUI
                loading={IsDeletingQuestion}
                className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  handleDeleteQuestion(item.id);
                }}
              >
                <ICONS.Remove className="text-rose-600 size-5 cursor-pointer" />
              </ButtonUI>
            </TooltipUI>

            <ToggleButton
              currentStatus={item.status}
              onToggle={() => handleToggle(item.id, !item.status)}
            />
          </div>
        </div>
      }
    >
      {item.positivePoints.map((p) => (
        <TreeItem
          key={p.id}
          itemId={p.message + p.id}
          label={
            <div className="flex items-center gap-2">
              <ICONS.Plus className="size-5 text-green-600" />
              <p>{p.message}</p>
            </div>
          }
        />
      ))}
      {item.negativePoints.map((p) => (
        <TreeItem
          key={p.id}
          itemId={p.message + p.id}
          label={
            <div className="flex items-center gap-2">
              <ICONS.Minus className="size-5 text-rose-600" />
              <p>{p.message}</p>
            </div>
          }
        />
      ))}

      {item.children?.map((item, index) => (
        <TreeItemRender key={index} item={item} />
      ))}
    </TreeItem>
  );
};
