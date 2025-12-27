import { createContext, useState, useMemo, useEffect } from "react";
import { createTheme } from "@mui/material/styles";
import { grey } from "@mui/material/colors";

// دالة تحديد الألوان
export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          // palette values for light mode
          text: {
            primary: "#2C3930",
          },
          myColor: {
            main: "#E8EFCF",
          },
          bg: {
            main: "#AFD198",
          },
          neutral: {
            main: "#64748B",
          },
          favColor: {
            main: grey[500],
          },
        }
      : {
          // palette values for dark mode
          text: {
            primary: "#AFD198",
          },
          myColor: {
            main: "#5F6F52",
          },
          bg: {
            main: "#2C3930",
          },
          neutral: {
            main: "#64748B",
          },
          favColor: {
            main: grey[800],
          },
        }),
  },
});

// context for color mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  // التعديل الذكي هنا:
  // إذا كانت القيمة المخزنة "dark" نستخدمها، وإلا نستخدم "light"
  // هذا يمنع الكود من الانهيار بسبب الكلمة الخطأ "lighBt"
  const [mode, setMode] = useState(
    localStorage.getItem("mode") === "dark" ? "dark" : "light"
  );

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
    }),
    []
  );

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  // إضافة useEffect لحفظ الوضع المختار في الذاكرة
  useEffect(() => {
    localStorage.setItem("mode", mode);
    // اختياري: إضافة كلاس للـ body للتحكم في CSS خارجي إذا لزم الأمر
    // document.body.setAttribute("data-theme", mode);
  }, [mode]);

  return [theme, colorMode];
};