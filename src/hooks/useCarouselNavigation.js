"use client";

import { useCallback, useState } from "react";

export default function useCarouselNavigation() {
  const [canGoPrevious, setCanGoPrevious] = useState(false);
  const [canGoNext, setCanGoNext] = useState(false);

  const updateNavigation = useCallback((swiper) => {
    if (!swiper || swiper.destroyed) {
      setCanGoPrevious(false);
      setCanGoNext(false);
      return;
    }

    const canNavigate = !swiper.isLocked;
    setCanGoPrevious(canNavigate && !swiper.isBeginning);
    setCanGoNext(canNavigate && !swiper.isEnd);
  }, []);

  return { canGoPrevious, canGoNext, updateNavigation };
}
