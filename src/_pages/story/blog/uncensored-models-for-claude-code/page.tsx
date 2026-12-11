import type { JSX } from "react";

import { buildUseCaseMetadata, UseCaseArticle } from "../_use-cases/article";
import type { UseCasePageData, UseCaseProps } from "../_use-cases/loader";

export const revalidate = 3600;

export const generateMetadata = (
  props: UseCaseProps,
): ReturnType<typeof buildUseCaseMetadata> =>
  buildUseCaseMetadata("coding", props);

export async function tanstackLoader(
  props: UseCaseProps,
): Promise<UseCasePageData> {
  const { loadUseCasePage } = await import("../_use-cases/loader");
  return loadUseCasePage("coding", props);
}

export function TanstackPage(data: UseCasePageData): JSX.Element {
  return <UseCaseArticle subject="coding" {...data} />;
}

export default async function UseCasePage(
  props: UseCaseProps,
): Promise<JSX.Element> {
  const data = await tanstackLoader(props);
  return <TanstackPage {...data} />;
}
