import clsx from 'clsx'
const isPrimary = true; // 条件 1
const isDisabled = false; // 条件 2

const className = clsx(
  "px-4 py-2 rounded", // 固定类名（必加）
  {
    "bg-blue-500 text-white": isPrimary, // isPrimary 为 true → 保留这些类
    "opacity-50 cursor-not-allowed": isDisabled, // isDisabled 为 false → 忽略这些类
  }
);

console.log(className); // 输出："px-4 py-2 rounded bg-blue-500 text-white"