"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ModelView from "../components/ModelView"
import React, { useRef, useState } from "react"
import { yellowImg } from "@/utils"
import * as THREE from "three"
import { Canvas } from "@react-three/fiber"
import { View } from "@react-three/drei"
import { models } from "@/constants"

const Model = () => {
  const [size, setSize] = useState("small")
  const [model, setModel] = useState({
    title: "iPhone 15 Pro in Natural Titanium",
    color: ["#8F8A81", "#FFE7B9", "#6F6C64"],
    img: yellowImg,
  })

  // camera controls
  const cameraControlSmall = useRef()
  const cameraControlLarge = useRef()

  // models
  const small = useRef(new THREE.Group())
  const large = useRef(new THREE.Group())

  // rotaion
  const [smallRotation, setsmallRotation] = useState(0)
  const [largeRotation, setlargeRotation] = useState(0)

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
            <ModelView
              index={1}
              groupRef={small}
              gsapType="view1"
              controlRef={cameraControlSmall}
              setRotationState={setsmallRotation}
              item={model}
              size={size}
            />
            <ModelView
              index={2}
              groupRef={large}
              gsapType="view2"
              controlRef={cameraControlLarge}
              setRotationState={setlargeRotation}
              item={model}
              size={size}
            />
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
              eventSource={document.getElementById("root")}
            >
              <View.Port />
            </Canvas>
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
                  ></li>
                ))}
              </ul>
              {/* button 2.24 start */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Model
