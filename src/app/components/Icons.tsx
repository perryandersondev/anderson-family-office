const MailIcon = ({ width = 37, height = 27, color = "#AE9C86", className = "" }) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 37 27"
        fill="none"
        className={className}
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill={color}
          d="M1.469,5.517L14.957,17.43c1.244,1.099,2.568,1.377,3.415,1.377
          c0.834,0,2.158-0.278,3.415-1.377L35.262,5.517v19.987H1.469V5.517z
          M1.469,1.678h33.793v1.866l-14.441,12.76
          c-0.953,0.847-1.933,1.019-2.449,1.019
          c-0.529,0-1.496-0.172-2.449-1.019
          L1.469,3.545V1.678z
          M0,0.196V27h36.732V0.196H0z"
        />
      </svg>
    );
  };
  
  export { MailIcon };
  



  const MenuLinesIcon = ({
    width = 69,
    height = 27,
    color = "#AE9C86",
  }) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 69 27"
        fill="none"
      >
        {/* Hidden paths kept for structure consistency */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill={color}
          d="M31.65,2.501c4.502,0,8.171,3.655,8.171,8.157
          s-3.668,8.171-8.171,8.171c-4.489,0-8.157-3.668-8.157-8.171
          S27.161,2.501,31.65,2.501z M31.65,0.17
          c-5.774,0-10.488,4.701-10.488,10.488S25.876,21.16,31.65,21.16
          c2.41,0,4.622-0.834,6.396-2.198l7.628,7.628
          c0.53,0.53,1.39,0.53,1.907,0c0.53-0.53,0.53-1.377,0-1.907
          l-7.628-7.628c1.377-1.775,2.198-3.986,2.198-6.396
          C42.152,4.871,37.437,0.17,31.65,0.17z"
          style={{ display: "none" }}
        />
  
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill={color}
          d="M17.469,5.517L30.957,17.43
          c1.244,1.099,2.568,1.377,3.415,1.377
          c0.834,0,2.158-0.278,3.415-1.377
          L51.262,5.517v19.987H17.469V5.517z
          M17.469,1.678h33.793v1.866l-14.441,12.76
          c-0.953,0.847-1.933,1.019-2.449,1.019
          c-0.529,0-1.496-0.172-2.449-1.019
          L17.469,3.545V1.678z
          M16,0.196V27h36.732V0.196H16z"
          style={{ display: "none" }}
        />
  
        {/* Visible lines */}
        <line
          x1="1"
          y1="24.102"
          x2="68"
          y2="24.089"
          stroke={color}
          strokeWidth={1.5002}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
  
        <line
          x1="1.103"
          y1="13.75"
          x2="68"
          y2="13.75"
          stroke={color}
          strokeWidth={1.5002}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
  
        <line
          x1="1.103"
          y1="3.398"
          x2="68"
          y2="3.398"
          stroke={color}
          strokeWidth={1.5002}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };
  
  export { MenuLinesIcon };
  

  import React from "react";

type CloseIconProps = {
  width?: number;
  height?: number;
  color?: string;
  className?: string;
};

const CloseIcon: React.FC<CloseIconProps> = ({
  width = 69,
  height = 27,
  color = "#AE9C86",
  className = "",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 69 27"
      fill="none"
      className={className}
    >
      {/* Hidden paths preserved */}
      <path
        fill={color}
        d="M31.65,2.501c4.502,0,8.171,3.655,8.171,8.157s-3.668,8.171-8.171,8.171
        c-4.489,0-8.157-3.668-8.157-8.171S27.161,2.501,31.65,2.501z
        M31.65,0.17c-5.774,0-10.488,4.701-10.488,10.488
        S25.876,21.16,31.65,21.16c2.41,0,4.622-0.834,6.396-2.198
        l7.628,7.628c0.53,0.53,1.39,0.53,1.907,0c0.53-0.53,0.53-1.377,0-1.907
        l-7.628-7.628c1.377-1.775,2.198-3.986,2.198-6.396
        C42.152,4.871,37.437,0.17,31.65,0.17z"
        style={{ display: "none" }}
      />

      <path
        fill={color}
        d="M17.469,5.517L30.957,17.43c1.244,1.099,2.568,1.377,3.415,1.377
        c0.834,0,2.158-0.278,3.415-1.377L51.262,5.517v19.987H17.469V5.517z
        M17.469,1.678h33.793v1.866l-14.441,12.76
        c-0.953,0.847-1.933,1.019-2.449,1.019
        c-0.529,0-1.496-0.172-2.449-1.019
        L17.469,3.545V1.678z
        M16,0.196V27h36.732V0.196H16z"
        style={{ display: "none" }}
      />

      {/* Visible close (X) icon */}
      <path
        fill={color}
        d="M43.379,1.396l-0.983,0.983l11.819,11.819
        L42.396,26.017L43.379,27l11.819-11.819
        L67.017,27L68,26.017L56.181,14.198
        L68,2.379l-0.983-0.983L55.198,13.215
        L43.379,1.396z"
      />
    </svg>
  );
};

export { CloseIcon };
