import { uploadAttachmentsAction } from "@/actions/attachments/upload-attachments.action";
import {
  SubmitAttatchmentsSchema,
  type SubmitAttachmentsState,
} from "@/dtos/attatchment.dto";
import type { TaskEntity } from "@/dtos/task.dto";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "sonner";

export const useAddAttachments = (task: TaskEntity) => {
  const {
    control,
    formState: { errors },
    reset,
    handleSubmit,
    setError,
  } = useForm<SubmitAttachmentsState>({
    resolver: zodResolver(SubmitAttatchmentsSchema),
    defaultValues: { attachments: [] },
  });

  const uploadAttachmentsMutation = useMutation({
    mutationFn: uploadAttachmentsAction,

    onSuccess: () => {
      toast.success(`Files uploaded successfully`);
      reset();
    },

    onError: (error) => {
      console.log({ error });
      toast.error(`File upload failed`);
    },
  });

  const onSubmitForm: SubmitHandler<SubmitAttachmentsState> = (data) => {
    uploadAttachmentsMutation.mutate({ taskId: task.id, submitData: data });
  };
  return { control, onSubmitForm, handleSubmit, setError, errors, reset };
};
