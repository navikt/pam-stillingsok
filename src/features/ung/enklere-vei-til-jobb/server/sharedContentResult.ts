export type SharedContentError =
    | Readonly<{
          type: "configuration" | "invalid-request" | "network" | "timeout" | "not-found" | "invalid-response";
          message: string;
      }>
    | Readonly<{
          type: "http";
          message: string;
          status: number;
      }>
    | Readonly<{
          type: "invalid-contract";
          message: string;
          issuePaths: readonly string[];
          contractIssues?: readonly Readonly<{
              path: string;
              code: string;
              expected?: string;
              receivedType?: string;
          }>[];
      }>;

export type SharedContentResult<T> =
    | Readonly<{
          ok: true;
          data: T;
      }>
    | Readonly<{
          ok: false;
          error: SharedContentError;
      }>;
