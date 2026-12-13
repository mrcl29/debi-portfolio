export const ownerName = "Debi";
export const fullOwnerName = "Debora";
export const ownerSurname = "Milenova";
export const fullName = `${fullOwnerName} ${ownerSurname}`;
export const shortName = `${fullOwnerName} ${ownerSurname.charAt(0)}`;
export const currentYear = new Date().getFullYear();
export const shortYear = String(currentYear).slice(-2);
export const developerName = "Marc";
export const developerLinks = [
    {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/marc-llobera-villalonga/",
    },
    {
        id: "github",
        label: "GitHub",
        href: "https://github.com/mrcl29/debi-portfolio",
    },
] as const;
