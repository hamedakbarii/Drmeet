"use client";

import { useEffect } from "react";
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
        <div className="flex items-center justify-between">
          <p className="text-gray-600">{item.text}</p>

          <div className="flex items-center gap-2">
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
