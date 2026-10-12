import { useEffect } from "react";

const SITE_TITLE = "CPMT | Cassavant Precision Machine Tools";

// Sets the browser tab title for the current page, e.g. "Services | CPMT".
const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | CPMT` : SITE_TITLE;
  }, [title]);
};

export default useDocumentTitle;
