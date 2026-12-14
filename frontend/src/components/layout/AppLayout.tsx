// "use client";

// import { Box } from "@mui/material";
// import Sidebar from "./Sidebar";
// import Header from "./Header";

// interface AppLayoutProps {
//   children: React.ReactNode;
// }

// export default function AppLayout({ children }: AppLayoutProps) {
//   return (
//     <Box
//       sx={{
//         display: "flex",
//         minHeight: "100vh",
//         bgcolor: "var(--surface-muted)",
//       }}
//     >
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Right side */}
//       <Box
//         sx={{
//           flex: 1,
//           minWidth: 0,
//           display: "flex",
//           flexDirection: "column",
//         }}
//       >
//         <Header />

//         <Box
//           component="main"
//           sx={{
//             flex: 1,
//             p: {
//               xs: 2,
//               md: 3,
//             },
//             overflow: "auto",
//           }}
//         >
//           {children}
//         </Box>
//       </Box>
//     </Box>
//   );
// }
