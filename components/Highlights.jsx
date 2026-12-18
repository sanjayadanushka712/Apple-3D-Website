"use client"
import { rightImg, watchImg } from "@/utils"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import VideoCarousel from "./VideoCarousel"
import Image from "next/image"
import React from "react"

const Highlights = () => {
  useGSAP(() => {
    gsap.to("#title", {
      opacity: 1,
      y: 0,
    })

    gsap.to(".link", {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.25,
    })
  }, [])

  return (
    <section
      id="highlights"
      className="common-padding h-full w-screen overflow-hidden bg-zinc"
    >
      <div className="screen-max-width">
        <div className="mb-12 w-full items-end justify-between md:flex">
          <h1 id="title" className="section-heading">
            Get The highlights.
          </h1>
          <div className="flex flex-wrap items-end gap-5">
            <p className="link">
              Wath the film
              <Image
                src={watchImg}
                alt="watch"
                width={18}
                height={18}
                className="ml-2"
              />
            </p>
            <p className="link">
              Wath the event
              <Image
                src={rightImg}
                alt="watch"
                width={18}
                height={18}
                className="ml-2"
              />
            </p>
          </div>
        </div>

        <VideoCarousel />
      </div>
    </section>
  )
}

export default Highlights
