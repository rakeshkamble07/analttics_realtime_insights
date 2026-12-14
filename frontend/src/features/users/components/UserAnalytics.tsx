import { Box } from "@mui/material";

import UserGrowthChart from "./UserGrowthChart";
import UsersByRoleChart from "./UsersByRoleChart";
import UsersByCountry from "./UsersByCountry";

export default function UserAnalytics() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          lg: "1.45fr 1fr",
        },
        gap: 1.5,
        mt: 2,
      }}
    >
      <UserGrowthChart />

      <UsersByRoleChart />

      <Box sx={{ gridColumn: "1 / -1" }}>
        <UsersByCountry />
      </Box>
    </Box>
  );
}
