import { useEffect } from "react";

function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | DevBlog`;
  }, [title]);
}

export default usePageTitle;