import React from "react";
import Switch from "@mui/material/Switch";
import { styled } from "@mui/material/styles";
import { Tooltip } from "@mui/material";

const StyledSwitch = styled(Switch)(({ theme }) => ({
  width: 48, // tổng chiều rộng của track và thumb
  height: 24, // tổng chiều cao của track và thumb
  padding: 0, // padding nên được đặt là 0 để các kích thước là chính xác
  "& .MuiSwitch-switchBase": {
    padding: "6px",
    "&.Mui-checked": {
      transform: "translateX(24px)", // di chuyển thumb sang phải 24px khi bật
      color: "black", // màu của thumb khi checked
      "& + .MuiSwitch-track": {
        backgroundColor: "#252EAE", // màu của track khi bật
        opacity: 1, // track không trong suốt.
        border: "2px solid #252EAE", // Giữ màu viền là #252EAE khi bật
      },
      "& .MuiSwitch-thumb": {
        color: "#FFF", // đặt màu thumb là đen khi checked
        backgroundColor: "#FFF", // đặt màu nền thumb là đen khi checked
      },
    },
    "&.Mui-disabled": {
      "& + .MuiSwitch-track": {
        color: "#6D6D6D", // Màu của thumb khi disabled
        backgroundColor: "#6D6D6D", // Đặt lại nếu bạn muốn màu nền khác
        border: "2px solid #6D6D6D",
      },
      "& .MuiSwitch-thumb": {
        color: "#FFF", // đặt màu thumb là đen khi checked
        backgroundColor: "#FFF", // đặt màu nền thumb là đen khi checked
      },
    },
  },
  "& .MuiSwitch-thumb": {
    width: 12, // kích thước của thumb là bán kính 6px, tổng đường kính là 12px
    height: 12, // kích thước của thumb là bán kính 6px, tổng đường kính là 12px
    boxShadow: "none", // không có bóng đổ
    color: "#6D6D6D", // màu của thumb khi không checked
  },
  "& .MuiSwitch-track": {
    borderRadius: 12, // bán kính làm tròn của track
    backgroundColor: "#fff", // màu của track khi tắt
    border: "2px solid #6D6D6D",
    opacity: 1, // track không trong suốt
    width: "100%", // chiều rộng của track là toàn bộ chiều rộng của switch
    height: "100%", // chiều cao của track là toàn bộ chiều cao của switch
  },
}));

const CustomSwitch = ({ checked, onClick, disable }: any) => {
  return (
    <StyledSwitch
      disabled={disable}
      checked={checked}
      onClick={(el) => {
        el.stopPropagation();
        onClick();
      }}
    />
  );
};
export default CustomSwitch;
