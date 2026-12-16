// Google Apps Script へのフィードバック送信
const FEEDBACK_ENDPOINT = "https://script.google.com/macros/s/AKfycbysl3vNVbMmu48MBnfL5N8lr5oRmklC1cxdoafQ8UahwME4ZcMQ08I6rDYeKVOWRDc3/exec";
const feedbackForm = document.getElementById("feedback-form");
const configNote = document.getElementById("feedback-config-note");
if (configNote) { configNote.textContent = "ご回答は開発チームのGoogleスプレッドシートに保存されます。個人情報は記入しないでください。"; configNote.hidden = false; }
feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.getElementById("feedback-status");
  const button = feedbackForm.querySelector("button[type=submit]");
  const rating = parseInt(feedbackForm.elements.rating.value, 10);
  const message = feedbackForm.elements.message.value.trim();
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) { status.textContent = "満足度を選択してください。"; return; }
  if (!message || message.length > 1000) { status.textContent = "ご意見を1〜1000文字で入力してください。"; return; }
  button.disabled = true;
  status.textContent = "送信中…";
  try {
    const body = new URLSearchParams({rating: String(rating), message});
    const response = await fetch(FEEDBACK_ENDPOINT, {method: "POST", body, redirect: "follow", credentials: "omit"});
    if (!response.ok || (await response.text()).trim() !== "success") throw new Error("未確認");
    feedbackForm.reset();
    status.textContent = "ありがとう！ご意見を受け付けました。";
  } catch (error) {
    status.textContent = "保存を確認できませんでした。重複送信を避けるため、再送前に管理者へご確認ください。";
  } finally { button.disabled = false; }
});
0