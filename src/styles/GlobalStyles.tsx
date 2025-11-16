import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    
    :root{
            --col-green:hsl(172, 67%, 45%);
            --col-darkgreen: hsl(183, 100%, 15%);
            --col-shade-1:hsl(185, 41%, 84%);
            --col-shade-2:hsl(184, 14%, 56%);
            --col-shade-3:hsl(186, 14%, 43%);

            --col-gray:hsl(189, 47%, 97%);
    }

    *, *::after,*::before{
        padding: 0;
        margin: 0;
        box-sizing: border-box;
    }

    body{
        font-size: 24px;
        font-weight:700;
        background-color: var(--col-shade-1);
        font-family: "Space Mono", monospace;
    }
`;

export default GlobalStyles;
