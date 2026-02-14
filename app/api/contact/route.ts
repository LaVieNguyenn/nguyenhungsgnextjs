import { NextResponse } from "next/server";

type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

function validatePayload(payload: Partial<ContactPayload>) {
  if (!payload.name?.trim()) return "Vui lòng nhập tên.";
  if (!payload.email?.trim()) return "Vui lòng nhập email.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return "Email chưa hợp lệ.";
  if (!payload.phone?.trim()) return "Vui lòng nhập số điện thoại.";
  if (!payload.message?.trim()) return "Vui lòng nhập thông tin thêm.";
  return null;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<ContactPayload>;
    const validationError = validatePayload(payload);

    if (validationError) {
      return NextResponse.json({ ok: false, message: validationError }, { status: 400 });
    }

    const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
    if (!scriptUrl) {
      return NextResponse.json(
        { ok: false, message: "Thiếu cấu hình GOOGLE_APPS_SCRIPT_URL." },
        { status: 500 }
      );
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        message: payload.message,
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, message: "Không thể gửi dữ liệu đến Google Sheet." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, message: "Đã gửi dữ liệu thành công." });
  } catch {
    return NextResponse.json({ ok: false, message: "Lỗi xử lý dữ liệu biểu mẫu." }, { status: 500 });
  }
}
