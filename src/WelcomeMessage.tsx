import React from "react";

type Props = {
  name: string;
  uncompletedCount: number;
};

const WelcomeMessage = (props: Props) => {
  // 現在の時刻を取得
  const currentTime = new Date();
  const currentHour = currentTime.getHours();

  // 時間帯に応じた挨拶メッセージを決定
  let greeting = "こんにちは！";
  if (currentHour >= 5 && currentHour < 12) {
    greeting = "おはようございます！";
  } else if (currentHour >= 18 || currentHour < 5) {
    greeting = "こんばんは！";
  }

  return (
    <div className="text-blue-700">
      {greeting} {props.name}さん。現在の未完了タスクは{" "}
      <span className="font-bold">{props.uncompletedCount}</span> 個です。
    </div>
  );
};

export default WelcomeMessage;