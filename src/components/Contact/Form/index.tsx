"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import { zodResolver } from "@hookform/resolvers/zod";
import { cubicBezier, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  position: z.string().min(2, "Posição deve ter pelo menos 2 caracteres"),
  company: z.string().min(2, "Empresa deve ter pelo menos 2 caracteres"),
  collaborators: z.string().refine((val) => val !== "selecione a quantidade", {
    message: "Selecione a quantidade de colaboradores",
  }),
  description: z
    .string()
    .min(10, "Descrição deve ter pelo menos 10 caracteres"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

export const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: easeExpo,
      duration: 1,
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

export const itemFadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      ease: easeExpo,
      duration: 0.75,
    },
  },
};

export type CasePreviewProps = {
  title: string;
  text: string;
  cover: string;
  uid: string;
};

export default function ContactUs({
  title,
  text,
  cover,
  uid,
}: CasePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      collaborators: "selecione a quantidade",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Erro ao enviar:", errorData);
        return;
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error("Erro ao enviar formulário:", error);
    }
  };

  const handleTextareaInput = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const textarea = e.target;
      textarea.style.height = "auto";
      const lineHeight = parseInt(getComputedStyle(textarea).lineHeight) || 24;
      const maxHeight = lineHeight * 3;
      textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
    },
    []
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const input = e.target;
      const value = input.value;
      const placeholder = input.placeholder;

      // Cria um elemento temporário para medir o texto
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (context) {
        const computedStyle = window.getComputedStyle(input);
        context.font = computedStyle.font;

        // Mede o texto atual ou o placeholder
        const text = value || placeholder;
        const metrics = context.measureText(text);

        // Define a largura com um pequeno padding
        input.style.width = `${metrics.width + 4}px`;
      }
    },
    []
  );

  return (
    <motion.div
      ref={containerRef}
      className="relative overflow-hidden"
      variants={containerStagger}
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.3, once: true }}
    >
      <GridContainer cover={cover} cols={12} rows={2} textMiddle={false}>
        {/* Título - fica na row 1, alinhado embaixo */}
        <GridItem colSpan={4} rowStart={1} className="self-end">
          <motion.h2
            variants={itemFadeUp}
            initial={false}
            className="w-full text-[#737373] text-6xl md:text-lg-title md:leading-lg-title"
          >
            {title}
          </motion.h2>
        </GridItem>

        {/* Formulário - começa na row 2 */}
        <GridItem
          rowStart={2}
          colStart={1}
          colEnd={13}
          className="w-full self-start pt-8 2xl:col-start-3! 2xl:col-end-11! flex flex-col h-full justify-between md:justify-start"
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-2 md:gap-4 w-full"
          >
            {/* Primeira linha - Nome e Posição lado a lado no mobile */}
            <motion.div
              variants={itemFadeUp}
              className="text-rp-form leading-rp-text flex flex-wrap gap-2 md:gap-1.5"
            >
              <div className="flex gap-1 lg:gap-2 items-center">
                <label className="shrink-0 text-rp-form leading-rp-text text-basic-gray-02">
                  Meu nome é
                </label>
                <input
                  type="text"
                  placeholder="seu nome"
                  size={8}
                  {...register("name", {
                    onChange: handleInputChange,
                  })}
                  className={`bg-transparent border-b outline-none text-rp-form leading-rp-text placeholder:text-basic-gray-01 ${
                    errors.name
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
              </div>
              <div className="flex gap-1 lg:gap-2 items-center">
                <label className="shrink-0 text-rp-form leading-rp-text text-basic-gray-02">
                  {" "}
                  e eu sou
                </label>
                <input
                  type="text"
                  placeholder="sua posição"
                  size={10}
                  {...register("position", {
                    onChange: handleInputChange,
                  })}
                  className={`bg-transparent border-b outline-none text-rp-form leading-rp-text placeholder:text-basic-gray-01 ${
                    errors.position
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
              </div>
              <div className="flex gap-1 lg:gap-2 items-center">
                <label className="shrink-0 text-rp-form leading-rp-text text-basic-gray-02">
                  na
                </label>
                <input
                  type="text"
                  placeholder="nome da empresa"
                  size={15}
                  {...register("company", {
                    onChange: handleInputChange,
                  })}
                  className={`bg-transparent border-b outline-none text-rp-form leading-rp-text placeholder:text-basic-gray-01 ${
                    errors.company
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
                .
              </div>
              <div className="flex gap-1 items-center">
                <label className="shrink-0 text-rp-form leading-rp-text text-basic-gray-02">
                  Temos
                </label>
                <select
                  {...register("collaborators")}
                  className={`w-auto bg-transparent border-b outline-none text-rp-form leading-rp-text text-basic-gray-01 ${
                    errors.collaborators
                      ? "border-error text-error"
                      : "border-basic-gray-01"
                  }`}
                >
                  <option value="selecione a quantidade">
                    selecione a quantidade
                  </option>
                  <option value="25">25</option>
                  <option value="26-50">26-50</option>
                  <option value="51-100">51-100</option>
                  <option value="101-250">101-250</option>
                  <option value="251+">251+</option>
                </select>
              </div>
            </motion.div>

            {/* Segunda linha - Descrição */}
            <motion.div
              variants={itemFadeUp}
              className="text-rp-form leading-rp-text flex flex-wrap items-start gap-2"
            >
              <label className="text-rp-form leading-relaxed text-basic-gray-02 shrink-0">
                colaboradores e gostaríamos de falar sobre
              </label>
              <div className="flex items-end">
                <textarea
                  placeholder="breve descrição do seu projeto ou desafio"
                  rows={1}
                  cols={38}
                  {...register("description")}
                  onInput={handleTextareaInput}
                  className={`bg-transparent border-b outline-none text-rp-form mr-2 lg:text-rp-form placeholder:text-basic-gray-01 resize-none overflow-hidden placeholder:whitespace-nowrap ${
                    errors.description
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
                .
              </div>
            </motion.div>

            {/* Email e Telefone - lado a lado no mobile */}
            <motion.div
              variants={itemFadeUp}
              className="text-rp-form leading-rp-text flex flex-wrap gap-1 md:gap-2"
            >
              <div className="flex gap-2 items-center">
                <label className="shrink-0 text-rp-form leading-rp-text text-basic-gray-02">
                  Meu e-mail corporativo é
                </label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  size={13}
                  {...register("email", {
                    onChange: handleInputChange,
                  })}
                  className={`bg-transparent border-b outline-none text-rp-form leading-rp-text placeholder:text-basic-gray-01 ${
                    errors.email
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
              </div>

              <div className="flex gap-2 items-center">
                <label className="shrink-0 text-rp-form leading-rp-text text-basic-gray-02">
                  e meu telefone é
                </label>
                <input
                  type="tel"
                  placeholder="+55 (11) 99999-9999"
                  size={18}
                  {...register("phone", {
                    onChange: handleInputChange,
                  })}
                  className={`bg-transparent border-b outline-none text-rp-form leading-rp-text placeholder:text-basic-gray-01 ${
                    errors.phone
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
                .
              </div>
            </motion.div>

            {/* Botão Enviar */}
            <motion.div variants={itemFadeUp} className="flex">
              <div>
                <button
                  type="submit"
                  className="group flex items-center gap-2 3xl:gap-4 text-rp-text leading-rp-text cursor-pointer hover:text-basic-off-white transition-colors duration-200"
                  disabled={isSubmitting || isSubmitted}
                >
                  {isSubmitted
                    ? "enviado"
                    : isSubmitting
                    ? "enviando..."
                    : "enviar"}
                  {isSubmitted ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="group-hover:fill-basic-off-white transition-colors duration-200"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.149 20.57L2.28906 11.71L3.70905 10.29L10.849 17.43L20.1691 3.44L21.829 4.55L11.149 20.57Z"
                        fill="#737373"
                      />
                    </svg>
                  ) : (
                    <Image
                      src="/assets/icons/top-right-arrow.svg"
                      alt="Get Started"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="min-h-2 min-w-2 lg:min-h-3 lg:min-w-3 4xl:min-h-6 4xl:min-w-6 group-hover:brightness-0 group-hover:invert transition-all duration-200"
                    />
                  )}
                </button>
              </div>
            </motion.div>
          </form>

          {/* Política de Privacidade - fora do form, mas dentro do GridItem */}
          <motion.p
            variants={itemFadeUp}
            className="text-rp-text leading-rp-text text-[#737373] mb-14 opacity-1 md:mt-8"
          >
            Ao clicar no botão &ldquo;enviar&rdquo;, concordo com a{" "}
            <Link
              className="underline hover:text-basic-off-white transition-colors duration-200"
              href="/Soteria - Política de Dados.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Política de Privacidade.
            </Link>
          </motion.p>
        </GridItem>
      </GridContainer>
    </motion.div>
  );
}
