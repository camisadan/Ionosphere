// gets the token from the request and authenticates it. if its unauthorized, it returns 401.
export default async function authenticate(request, reply) {
  try {
    await request.jwtVerify({ onlyCookie: true });
  } catch {
    return reply.code(401).send({
      success: false,
      message: "Unauthorized",
    });
  }
}
