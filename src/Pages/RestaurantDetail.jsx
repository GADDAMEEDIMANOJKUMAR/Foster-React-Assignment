import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchRestaurantById } from "../api/apiService";
import html2canvas from "html2canvas"; // optional but convenient

export default function RestaurantDetail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const canvasRef = useRef(null);
  const imageRef = useRef(null); // hidden image to draw
  const [logoPos, setLogoPos] = useState({ x: 10, y: 10 }); // px from top-left
  const [scale, setScale] = useState(0.18); // logo scale relative to canvas width

  useEffect(() => {
    fetchRestaurantById(id)
      .then((r) => {
        setRestaurant(r);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!restaurant) return;
    // load images and draw on canvas
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const baseImg = new Image();
    baseImg.crossOrigin = "anonymous";
    baseImg.src = restaurant.image;
    const logoImg = new Image();
    logoImg.crossOrigin = "anonymous";
    logoImg.src = "/fastor-logo.png";

    // create promises that resolve on load OR error so Promise.all won't hang
    const basePromise = new Promise((res) => {
      baseImg.onload = () => res({ ok: true, img: baseImg });
      baseImg.onerror = (e) => {
        console.error("Base image failed to load:", restaurant.image, e);
        res({ ok: false, img: baseImg });
      };
    });
    const logoPromise = new Promise((res) => {
      logoImg.onload = () => res({ ok: true, img: logoImg });
      logoImg.onerror = (e) => {
        console.warn("Logo failed to load, continuing without logo", e);
        res({ ok: false, img: logoImg });
      };
    });

    Promise.all([basePromise, logoPromise]).then(([baseRes, logoRes]) => {
      if (!baseRes.ok) {
        // base image failed — nothing sensible to draw
        console.error("Cannot draw: base image unavailable");
        return;
      }
      // set canvas size to base image natural size but clamp for screen
      const maxW = 1000;
      const w = Math.min(baseImg.naturalWidth, maxW);
      const ratio = w / baseImg.naturalWidth;
      const h = baseImg.naturalHeight * ratio;
      canvas.width = w;
      canvas.height = h;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(baseImg, 0, 0, canvas.width, canvas.height);

      // draw logo only if it actually loaded
      if (logoRes.ok) {
        const logoW = canvas.width * scale;
        const logoH = logoImg.naturalHeight * (logoW / logoImg.naturalWidth);
        ctx.drawImage(logoImg, logoPos.x, logoPos.y, logoW, logoH);
      }
    });
  }, [restaurant, logoPos, scale]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!restaurant) return <div className="p-6">Not found</div>;

  // share via Web Share API (image blob)
  async function handleShare() {
    try {
      const canvas = canvasRef.current;
      if (navigator.canShare && navigator.canShare({ files: [] })) {
        const blob = await new Promise((res) =>
          canvas.toBlob(res, "image/png")
        );
        const file = new File([blob], `${restaurant.name}-fastor.png`, {
          type: "image/png",
        });
        await navigator.share({
          files: [file],
          title: restaurant.name,
          text: "Shared from Fastor",
        });
      } else {
        // fallback: open in new tab or trigger download
        const data = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = data;
        a.download = `${restaurant.name}-fastor.png`;
        a.click();
      }
    } catch (err) {
      console.error(err);
      alert("Share failed — using download fallback");
      const canvas = canvasRef.current;
      const data = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = data;
      a.download = `${restaurant.name}-fastor.png`;
      a.click();
    }
  }

  function handleDownload() {
    const canvas = canvasRef.current;
    const data = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = data;
    a.download = `${restaurant.name}-fastor.png`;
    a.click();
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-3">{restaurant.name}</h2>
      <p className="text-sm text-gray-600 mb-4">{restaurant.description}</p>

      <div className="mb-3">
        <label className="block text-sm text-gray-700">Logo scale</label>
        <input
          type="range"
          min="0.05"
          max="0.4"
          step="0.01"
          value={scale}
          onChange={(e) => setScale(Number(e.target.value))}
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm text-gray-700">
          Logo position (x,y)
        </label>
        <div className="flex gap-2 mt-1">
          <input
            className="px-2 py-1 border rounded"
            value={logoPos.x}
            onChange={(e) =>
              setLogoPos((pos) => ({ ...pos, x: Number(e.target.value) }))
            }
          />
          <input
            className="px-2 py-1 border rounded"
            value={logoPos.y}
            onChange={(e) =>
              setLogoPos((pos) => ({ ...pos, y: Number(e.target.value) }))
            }
          />
        </div>
      </div>

      <div className="border p-2 inline-block">
        <canvas
          ref={canvasRef}
          style={{ maxWidth: "100%", height: "auto", display: "block" }}
        />
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={handleShare}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Share / Download
        </button>
        <button
          onClick={handleDownload}
          className="bg-gray-200 px-4 py-2 rounded"
        >
          Download
        </button>
      </div>
    </div>
  );
}
