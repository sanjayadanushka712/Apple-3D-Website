"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ModelView from "./ModelView"
import ModelErrorBoundary from "./ModelErrorBoundary"
import Loader from "./Loader"
import React, { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { yellowImg } from "@/utils"
import * as THREE from "three"
import { Canvas } from "@react-three/fiber"
import { View } from "@react-three/drei"
import { models, sizes } from "@/constants"
import { animateWithGsapTimeline } from "@/utils/animations"

const emptySubscribe = () => () => {}

const Model = () => {
  const [size, setSize] = useState("small")
  const [model, setModel] = useState({
    title: "iPhone 15 Pro in Natural Titanium",
    color: ["#8F8A81", "#FFE7B9", "#6F6C64"],
    img: yellowImg,
  })

  // Safely access document.body on the client without triggering cascading renders
  const eventSource = useSyncExternalStore(
    emptySubscribe,
    () => document.body,
    () => null
  )

  // camera controls
  const cameraControlSmall = useRef()
  const cameraControlLarge = useRef()

  // models
  const small = useRef(new THREE.Group())
  const large = useRef(new THREE.Group())

  // rotation (refs so dragging doesn't retrigger the size-toggle animation)
  const smallRotation = useRef(0)
  const largeRotation = useRef(0)

  useEffect(() => {
    const timeline = gsap.timeline()

    if (size === "large") {
      animateWithGsapTimeline(
        timeline,
        small,
        smallRotation.current,
        "#view1",
        "#view2",
        {
          transform: "translateX(-100%)",
          duration: 2,
        }
      )
    }

    if (size === "small") {
      animateWithGsapTimeline(
        timeline,
        large,
        largeRotation.current,
        "#view2",
        "#view1",
        {
          transform: "translateX(0)",
          duration: 2,
        }
      )
    }
  }, [size])

  useGSAP(() => {
    gsap.to("#heading", {
      y: 0,
      opacity: 1,
    })
  }, [])

  return (
    <section className="common-padding">
      <div className="screen-max-width">
        <h1 id="heading" className="section-heading">
          Take a closer look.
        </h1>
        <div className="mt-5 flex flex-col items-center">
          <div className="relative h-[75vh] w-full overflow-hidden md:h-[90vh]">
            <Loader />
            <ModelErrorBoundary
              fallback={
                <div className="flex h-full w-full items-center justify-center text-center text-sm text-white/60">
                  3D model unavailable. Add{" "}
                  <code className="mx-1">public/models/scene.glb</code> to
                  enable it.
                </div>
              }
            >
              <ModelView
                index={1}
                groupRef={small}
                gsapType="view1"
                controlRef={cameraControlSmall}
                setRotationState={(val) => {
                  smallRotation.current = val
                }}
                item={model}
                size={size}
              />
              <ModelView
                index={2}
                groupRef={large}
                gsapType="view2"
                controlRef={cameraControlLarge}
                setRotationState={(val) => {
                  largeRotation.current = val
                }}
                item={model}
                size={size}
              />

              {eventSource && (
                <Canvas
                  className="h-full w-full"
                  style={{
                    position: "fixed",
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    overflow: "hidden",
                  }}
                  eventSource={eventSource}
                >
                  <View.Port />
                </Canvas>
              )}
            </ModelErrorBoundary>
          </div>

          <div className="mx-auto w-full">
            <p className="mb-5 text-center text-sm font-light">{model.title}</p>
            <div className="flex-center">
              <ul className="color-container">
                {models.map((item, i) => (
                  <li
                    key={i}
                    className="mx-2 h-6 w-6 cursor-pointer rounded-full"
                    style={{
                      backgroundColor: item.color[0],
                    }}
                    onClick={() => setModel(item)}
                  />
                ))}
              </ul>
              <div className="size-btn-container">
                {sizes.map(({ label, value }) => (
                  <button
                    key={label}
                    type="button"
                    className="size-btn"
                    style={{
                      backgroundColor: size === value ? "white" : "transparent",
                      color: size === value ? "black" : "white",
                    }}
                    onClick={() => setSize(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Model
