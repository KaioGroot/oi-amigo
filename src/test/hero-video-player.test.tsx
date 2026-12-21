import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroVideoPlayer, formatVideoTime } from "../components/hero-video-player";

let video: HTMLVideoElement;
let paused = false;
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  paused = false;
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
    paused = false; this.dispatchEvent(new Event("play")); return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (this: HTMLMediaElement) {
    paused = true; this.dispatchEvent(new Event("pause"));
  });
  render(<HeroVideoPlayer src="/existing.mp4" poster="/existing.webp" />);
  video = screen.getByLabelText("Vídeo de apresentação do Mundo das Descobertas Kids");
  Object.defineProperty(video, "duration", { configurable: true, value: 60 });
  Object.defineProperty(video, "paused", { configurable: true, get: () => paused });
  fireEvent.loadedMetadata(video);
  fireEvent.play(video);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers(); });
const player = () => screen.getByRole("region", { name: "Player do Mundo das Descobertas Kids" });

describe("Controles do vídeo principal", () => {
  it("preserva a fonte e inicia sem controles nativos, com autoplay, loop e playsInline", () => {
    expect(video.getAttribute("src")).toBe("/existing.mp4");
    expect(video.controls).toBe(false);
    expect(video.autoplay).toBe(true);
    expect(video.loop).toBe(true);
    expect(video.playsInline).toBe(true);
    expect(video.muted).toBe(true);
  });
  it("pausa e reproduz com K ou espaço no player", () => {
    fireEvent.keyDown(player(), { key: "k" });
    expect(video.paused).toBe(true);
    fireEvent.keyDown(player(), { key: " " });
    expect(video.paused).toBe(false);
  });
  it("limita saltos de 10 segundos ao início e fim do vídeo", () => {
    video.currentTime = 5;
    fireEvent.click(screen.getByRole("button", { name: "Voltar 10 segundos" }));
    expect(video.currentTime).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Avançar 10 segundos" }));
    expect(video.currentTime).toBe(10);
    video.currentTime = 55;
    fireEvent.keyDown(player(), { key: "ArrowRight" });
    expect(video.currentTime).toBe(60);
    fireEvent.keyDown(player(), { key: "ArrowLeft" });
    expect(video.currentTime).toBe(50);
  });
  it("mantém a busca do slider independente dos atalhos de salto", () => {
    const progress = screen.getByRole("slider", { name: "Progresso do vídeo" });
    fireEvent.keyDown(progress, { key: "End" });
    expect(video.currentTime).toBe(60);
    fireEvent.keyDown(progress, { key: "Home" });
    expect(video.currentTime).toBe(0);
  });
  it("controla volume e mudo sem ultrapassar os limites", () => {
    fireEvent.keyDown(player(), { key: "ArrowDown" });
    expect(video.volume).toBeCloseTo(0.9);
    expect(video.muted).toBe(false);
    fireEvent.keyDown(player(), { key: "ArrowUp" });
    fireEvent.keyDown(player(), { key: "ArrowUp" });
    expect(video.volume).toBe(1);
    fireEvent.keyDown(player(), { key: "m" });
    expect(video.muted).toBe(true);
    video.volume = 0;
    fireEvent.click(screen.getByRole("button", { name: "Ativar som do vídeo" }));
    expect(video.volume).toBe(0.5);
    expect(video.muted).toBe(false);
  });
  it("formata o tempo atual e duração em minutos e segundos", () => {
    expect(formatVideoTime(12)).toBe("0:12");
    expect(formatVideoTime(60)).toBe("1:00");
    expect(formatVideoTime(Number.NaN)).toBe("0:00");
    video.currentTime = 12;
    fireEvent.timeUpdate(video);
    expect(screen.getByLabelText("Tempo do vídeo").textContent).toBe("0:12 / 1:00");
  });
  it("oculta controles após 3 segundos e revela no foco, mantendo-os visíveis ao pausar", () => {
    act(() => vi.advanceTimersByTime(3000));
    expect(player()).toHaveAttribute("data-controls-visible", "false");
    fireEvent.focus(player());
    expect(player()).toHaveAttribute("data-controls-visible", "true");
    fireEvent.keyDown(player(), { key: "k" });
    act(() => vi.advanceTimersByTime(4000));
    expect(player()).toHaveAttribute("data-controls-visible", "true");
  });
  it("não dispara atalhos fora do player", () => {
    fireEvent.keyDown(document.body, { key: "k" });
    expect(video.paused).toBe(false);
  });
  it("pede tela cheia do player inteiro, não apenas do vídeo", () => {
    const request = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(player(), "requestFullscreen", { configurable: true, value: request });
    fireEvent.keyDown(player(), { key: "f" });
    expect(request).toHaveBeenCalledOnce();
  });
});