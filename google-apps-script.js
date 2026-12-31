const TELEGRAM_BOT_TOKEN = "YOUR_TELEGRAM_BOT_TOKEN";
const TELEGRAM_CHAT_ID = "YOUR_TELEGRAM_CHAT_ID";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời gian", "Họ tên", "SĐT", "Địa chỉ",
        "Tuổi", "Vị Phật", "Giá (VNĐ)", "UTM Ads", "Link trang"
      ]);
    }

    const orderPrice = Number(data.price) || 329000;
    const priceText = String(orderPrice).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";

    sheet.appendRow([
      data.created_at || new Date().toLocaleString("vi-VN"),
      data.name || "",
      "'" + (data.phone || ""),
      data.address || "",
      data.zodiac || "",
      data.buddha || "",
      orderPrice,
      data.utm || "",
      data.page_url || ""
    ]);

    if (TELEGRAM_BOT_TOKEN !== "YOUR_TELEGRAM_BOT_TOKEN" && TELEGRAM_CHAT_ID !== "YOUR_TELEGRAM_CHAT_ID") {
      const msg =
        "ĐƠN MỚI PBM (" + priceText + ")\n" +
        "Khách: " + (data.name || "") + "\n" +
        "SĐT: " + (data.phone || "") + "\n" +
        "Địa chỉ: " + (data.address || "") + "\n" +
        "Bản mệnh: " + (data.zodiac || "") + " - " + (data.buddha || "") + "\n" +
        "Nguồn: " + (data.utm || "direct");

      UrlFetchApp.fetch("https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage", {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: msg })
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
