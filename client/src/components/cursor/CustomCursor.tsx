import { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  const mouse = useRef({
    x: 0,
    y: 0,
  });

  const position = useRef({
    x: 0,
    y: 0,
  });

  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = event.clientX;
      mouse.current.y = event.clientY;

      setVisible(true);

      const target =
        event.target as HTMLElement | null;

      const interactive =
        target?.closest(
          "button, a, [data-cursor]"
        );

      setIsHovering(Boolean(interactive));
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove,
    );

    document.addEventListener(
      "mouseleave",
      handleMouseLeave,
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove,
      );

      document.removeEventListener(
        "mouseleave",
        handleMouseLeave,
      );
    };
  }, []);

  useEffect(() => {
    let animationFrame: number;

    const animate = () => {
      position.current.x +=
        (mouse.current.x - position.current.x) *
        0.18;

      position.current.y +=
        (mouse.current.y - position.current.y) *
        0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate3d(
            ${position.current.x}px,
            ${position.current.y}px,
            0
          )`;
      }

      animationFrame =
        requestAnimationFrame(animate);
    };

    animationFrame =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${
        visible ? "custom-cursor--visible" : ""
      } ${
        isHovering
          ? "custom-cursor--hover"
          : ""
      }`}
    >
      <span className="custom-cursor__ring">
        <span className="custom-cursor__symbol">
          ◈
        </span>
      </span>

      {isHovering && (
        <span className="custom-cursor__label">
          VIEW
        </span>
      )}
    </div>
  );
};

export default CustomCursor;