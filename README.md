This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Google Sheet Contact Setup

Để form liên hệ đẩy dữ liệu vào Google Sheet (các cột: `TÊN`, `GMAIL`, `SỐ ĐIỆN THOẠI`, `THÔNG TIN THÊM`, `NGÀY ĐĂNG KÝ`), làm theo các bước sau.

### 1) Tạo Apps Script trong Google Sheet

Mở sheet của bạn: `https://docs.google.com/spreadsheets/d/1FyvUFzls1h-zVxpOszhirE8PtR8AFX2aloooWmoApQA/edit?gid=0#gid=0`

- Chọn `Extensions` → `Apps Script`
- Dán code sau vào `Code.gs`:

```javascript
function doPost(e) {
	try {
		var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
		var data = JSON.parse(e.postData.contents);

		sheet.appendRow([
			data.name || "",
			data.email || "",
			data.phone || "",
			data.message || "",
			data.submittedAt || new Date().toISOString(),
		]);

		return ContentService
			.createTextOutput(JSON.stringify({ ok: true }))
			.setMimeType(ContentService.MimeType.JSON);
	} catch (error) {
		return ContentService
			.createTextOutput(JSON.stringify({ ok: false, message: String(error) }))
			.setMimeType(ContentService.MimeType.JSON);
	}
}
```

### 2) Deploy Apps Script thành Web App

- Bấm `Deploy` → `New deployment`
- Type: `Web app`
- Execute as: `Me`
- Who has access: `Anyone`
- Copy URL web app (dạng `https://script.google.com/macros/s/.../exec`)

### 3) Cấu hình env trong Next.js

Tạo file `.env.local` ở root project:

```env
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/REPLACE_WITH_YOUR_DEPLOYMENT_ID/exec
```

### 4) Chạy lại project

```bash
npm run dev
```

Form liên hệ hiện gửi qua API server `POST /api/contact`, sau đó backend đẩy sang Apps Script URL.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
