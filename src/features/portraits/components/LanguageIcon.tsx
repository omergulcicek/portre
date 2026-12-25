import { cn } from "cn"

import html from "@/assets/icons/html5.svg"
import reactDark from "@/assets/icons/react-dark.svg"
import reactLight from "@/assets/icons/react-light.svg"
import vue from "@/assets/icons/vue.svg"

import type { SnippetLanguage } from "@/features/portraits/types/portre.types"

type LanguageIconProps = {
  language: SnippetLanguage
}

const iconClass = "size-4 shrink-0 object-contain"

/** The logo in a tab, from svgl.app. The tab is the `group` around it, and the text next to it its name. */
export function LanguageIcon({ language }: LanguageIconProps) {
  if (language !== "react")
    return <img src={language === "html" ? html : vue} alt="" className={iconClass} />

  // The open tab is turquoise in both themes, where only the dark blue one can be seen.
  return (
    <>
      <img
        src={reactLight}
        alt=""
        className={cn(iconClass, "dark:hidden dark:group-data-active:block")}
      />
      <img
        src={reactDark}
        alt=""
        className={cn(iconClass, "hidden dark:block dark:group-data-active:hidden")}
      />
    </>
  )
}
