import React, { useState, useRef, useContext, forwardRef } from "react";
import { useTexture, Text, useCursor, useFont } from "@react-three/drei";
import * as THREE from "three";
import { ImageMetadata } from "../../types/museum";
import { ZoomContext } from "../../contexts/ZoomContext";

interface FrameProps {
  position: [number, number, number];
  rotation: [number, number, number];
  image: ImageMetadata;
  index: number;
  onFrameClick?: (index: number) => void;
}

useFont.preload("/3d-gallery/fonts/Inter_28pt-SemiBold.ttf");

const Frame = forwardRef<THREE.Mesh, FrameProps>(
  ({ position, rotation, image, index, onFrameClick }, ref) => {
    const [hovered, setHovered] = useState(false);

    const [error, setError] = useState(false);
    const internalRef = useRef<THREE.Mesh>(null);

    const { zoomedFrameId } = useContext(ZoomContext);
    const isZoomed = zoomedFrameId === index;

    useCursor(hovered);

    const texture = useTexture(image.url);

    React.useEffect(() => {
      const handleError = () => {
        console.warn(`Failed to load image ${index + 1}`);
        setError(true);
      };

      if (texture && texture.source) {
        texture.source.data.addEventListener("error", handleError);
        return () => {
          texture.source.data.removeEventListener("error", handleError);
        };
      }
    }, [texture, index]);

    if (texture) {
      texture.minFilter = THREE.LinearFilter;
    }

    const aspectRatio =
      texture && texture.image ? texture.image.width / texture.image.height : 1;
    const width = 1.5;
    const height = width / aspectRatio;

    React.useEffect(() => {
      if (!internalRef.current) return;

      if (typeof ref === "function") {
        ref(internalRef.current);
      } else if (ref) {
        (ref as React.MutableRefObject<THREE.Mesh>).current =
          internalRef.current;
      }
    }, [ref]);

    const handleClick = () => {
      if (onFrameClick) {
        onFrameClick(index);
      }
    };

    // Determine text position based on textPosition property
    let textPosition: [number, number, number];
    let textAnchorX: "left" | "center" | "right";
    let textAlign: "left" | "center" | "right";
    let maxWidth: number;

    switch (image.textPosition) {
      case "bottom":
        // -height / 2 gets to the bottom edge of the frame.
        // -0.15 adds a small, clean gap between the frame and the text.
        textPosition = [0, -height / 2 - 0.15, 0.1];
        textAnchorX = "center";
        textAlign = "center";
        maxWidth = 1.5;
        break;
      case "right":
        textPosition = [0.85, 0, 0.1];
        textAnchorX = "left";
        textAlign = "left";
        maxWidth = 1.5;
        break;
      case "left":
        textPosition = [-0.85, 0, 0.1];
        textAnchorX = "right";
        textAlign = "right";
        maxWidth = 1.5;
        break;
      default:
        textPosition = [0, -height / 2 - 0.35, 0.1];
        textAnchorX = "center";
        textAlign = "center";
        maxWidth = 1.5;
    }

    return (
      <group position={position} rotation={rotation}>
        <mesh
          ref={internalRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={handleClick}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[width + 0.1, height + 0.1, 0.1]} />
          <meshStandardMaterial color="#222" />

          <mesh position={[0, 0, 0.051]}>
            <planeGeometry args={[width, height]} />
            {error ? (
              <meshBasicMaterial color="#444">
                <Text
                  position={[0, 0, 0.01]}
                  fontSize={0.1}
                  color="white"
                  anchorX="center"
                  anchorY="middle"
                  font="Times New Roman"
                >
                  Image not available
                </Text>
              </meshBasicMaterial>
            ) : (
              <meshBasicMaterial map={texture} toneMapped={true} color="#ddd" />
            )}
          </mesh>
        </mesh>

        {/* Text label - STRICT conditional rendering - ONLY when zoomed */}
        {isZoomed && (
          <group position={textPosition}>
            {/* Title - slightly larger and bold */}
            <Text
              position={[0, 0, 0]}
              fontSize={0.08}
              color="#ffffff"
              anchorX={textAnchorX}
              anchorY="middle"
              maxWidth={maxWidth}
              textAlign={textAlign}
              font="/3d-gallery/fonts/Inter_28pt-SemiBold.ttf"
            >
              {image.title}
            </Text>
            
            {/* Description - smaller and lighter */}
            <Text
              position={[0, -0.08, 0]}
              fontSize={0.06}
              color="#cccccc"
              anchorX={textAnchorX}
              anchorY="middle"
              maxWidth={maxWidth}
              textAlign={textAlign}
              lineHeight={1.3}
              font="/3d-gallery/fonts/Inter_28pt-SemiBold.ttf"
            >
              {image.description}
            </Text>
          </group>
        )}
      </group>
    );
  }
);

export default Frame;
