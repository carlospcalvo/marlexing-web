import { handleContact, type Env } from "../../worker/contact";

interface Context {
  request: Request;
  env: Env;
}

export async function onRequestPost({
  request,
  env,
}: Context): Promise<Response> {
  return handleContact(request, env);
}
