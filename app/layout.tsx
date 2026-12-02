import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
export const metadata: Metadata = { title: "Gujarat Exam Hub | મફત સરકારી પરીક્ષા તૈયારી", description: "ગુજરાત સરકારની ભરતી પરીક્ષાઓ માટે મફત અભ્યાસ સામગ્રી, Mock Tests, જૂનાં પેપર અને ભરતી અપડેટ્સ." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="gu"><body><Header/><main>{children}</main><Footer/></body></html>; }
