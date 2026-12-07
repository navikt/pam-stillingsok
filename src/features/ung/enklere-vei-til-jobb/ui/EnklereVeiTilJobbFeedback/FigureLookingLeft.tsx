import type * as React from "react";

type Props = Omit<React.SVGProps<SVGSVGElement>, "children">;

export function FigureLookingLeft(props: Props) {
    return (
        <svg
            width="93"
            height="43"
            viewBox="0 0 93 43"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
            {...props}
        >
            <path
                d="M46.2269 0.272015C72.6422 -2.23159 89.5186 12.7897 92.4537 35.3207C92.7899 37.9014 92.7775 40.3508 92.4537 42.665H1.01656C0.350525 40.2967 2.28882e-05 37.8397 2.28882e-05 35.3207C2.28882e-05 15.9639 19.8115 2.77562 46.2269 0.272015Z"
                fill="#FF9843"
            />
            <g clipPath="url(#clip0_1490_1722)">
                <rect width="35.2205" height="19.8481" transform="matrix(-1 0 0 1 64.5691 17.8281)" fill="#FF9843" />
                <ellipse cx="58.061" cy="27.7522" rx="6.50813" ry="9.92407" fill="white" />
                <ellipse cx="55.7566" cy="25.3972" rx="3.44548" ry="6.10712" fill="#024B62" />
                <ellipse cx="35.8567" cy="27.7522" rx="6.50813" ry="9.92407" fill="white" />
                <ellipse cx="33.6018" cy="25.3972" rx="3.44548" ry="6.10712" fill="#024B62" />
            </g>
            <defs>
                <clipPath id="clip0_1490_1722">
                    <rect width="35.2205" height="19.8481" fill="white" transform="matrix(-1 0 0 1 64.5691 17.8281)" />
                </clipPath>
            </defs>
        </svg>
    );
}
