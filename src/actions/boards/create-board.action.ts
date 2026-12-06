import { kanbanApplicationApi } from "@/api/kanban-application/kanban-application.api";
import type { SubmitBoardState } from "@/dtos/board.dtos";
import type { CreateBoardResponse } from "@/interfaces/board.interface";

type CreateBoardSubmitData = SubmitBoardState & { slug: string };

export const createBoardAction = async (submitData: CreateBoardSubmitData) => {
  // await new Promise((resolve) => setTimeout(resolve, 4000));
  const { data } = await kanbanApplicationApi.post<CreateBoardResponse>(
    `/boards/`,
    submitData,
  );
  return data;
};
