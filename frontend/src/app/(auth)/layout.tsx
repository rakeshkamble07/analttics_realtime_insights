// import { Box } from "@mui/material";
// import AuthBrandPanel from "@/features/auth/AuthBrandPanel";

// export default function AuthLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         backgroundColor: "#F5F7FB",
//       }}
//     >
//       {/* Left side */}
//       {/* <AuthBrandPanel /> */}

//       {/* Right side */}
//       <Box
//         sx={{
//           flex: 1,
//           minWidth: 0,
//           display: "flex",
//           flexDirection: "column",
//         }}
//       >
//         {children}
//       </Box>
//     </Box>
//   );
// }

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
