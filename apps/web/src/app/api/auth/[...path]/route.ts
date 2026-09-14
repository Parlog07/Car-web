import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { webEnv } from "@/lib/env";

async function proxyAuthRequest(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const targetUrl = `${webEnv.apiBaseUrl}/api/auth/${path.join("/")}`;
  const requestHeaders = await headers();
  const contentType = request.headers.get("content-type");
  const body = request.method === "GET" || request.method === "HEAD" ? undefined : await request.text();

  try {
    const response = await fetch(targetUrl, {
      method: request.method,
      headers: {
        cookie: requestHeaders.get("cookie") ?? "",
        ...(contentType ? { "content-type": contentType } : {})
      },
      body,
      cache: "no-store"
    });

    const responseText = await response.text();
    const nextResponse = new NextResponse(responseText, {
      status: response.status,
      headers: {
        "content-type": response.headers.get("content-type") ?? "application/json"
      }
    });

    const setCookie = response.headers.get("set-cookie");

    if (setCookie) {
      nextResponse.headers.set("set-cookie", setCookie);
    }

    return nextResponse;
  } catch {
    return NextResponse.json(
      {
        message: "Authentication service is currently unavailable"
      },
      { status: 503 }
    );
  }
}

export async function GET(request: Request, context: { params: Promise<{ path: string[] }> }) {
  return proxyAuthRequest(request, context);
}

export async function POST(request: Request, context: { params: Promise<{ path: string[] }> }) {
  return proxyAuthRequest(request, context);
}

export async function PATCH(request: Request, context: { params: Promise<{ path: string[] }> }) {
  return proxyAuthRequest(request, context);
}
