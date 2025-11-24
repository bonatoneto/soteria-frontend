"use client";

import { useRef, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import GridContainer, { GridItem } from "@/components/GridContainer";
import { motion } from "framer-motion";
import { cubicBezier } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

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
    console.log("Form data:", data);
    // Aqui você pode adicionar a lógica de envio do formulário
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
          className="w-full self-start pt-8 2xl:col-start-3! 2xl:col-end-11!"
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-2 md:gap-4 w-full"
          >
            {/* Primeira linha - Nome e Posição lado a lado no mobile */}
            <motion.div
              variants={itemFadeUp}
              className="text-[clamp(0.75rem,2.222vh,2.222vh)] flex flex-wrap gap-2 md:gap-1.5 md:mt-8"
            >
              <div className="flex gap-2 items-center">
                <label className="shrink-0 text-xs lg:text-2xl text-basic-gray-02">
                  Meu nome é
                </label>
                <input
                  type="text"
                  placeholder="seu nome"
                  size={8}
                  {...register("name")}
                  className={`w-auto bg-transparent border-b outline-none text-xs lg:text-2xl placeholder:text-basic-gray-01 ${
                    errors.name
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
              </div>
              <div className="flex gap-2 items-center">
                <label className="shrink-0 text-xs lg:text-2xl text-basic-gray-02">
                  {" "}e eu sou
                </label>
                <input
                  type="text"
                  placeholder="sua posição"
                  size={11}
                  {...register("position")}
                  className={` bg-tansparent border-b outline-none text-xs lg:text-2xl placeholder:text-basic-gray-01 ${
                    errors.position
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
              </div>
              <div className="flex gap-2 items-center">
                <label className="shrink-0 text-xs lg:text-2xl text-basic-gray-02">
                  na
                </label>
                <input
                  type="text"
                  placeholder="nome da empresa"
                  size={16}
                  {...register("company")}
                  className={`w-auto bg-transparent border-b outline-none text-xs lg:text-2xl placeholder:text-basic-gray-01 ${
                    errors.company
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
                .
              </div>
              <div className="flex gap-2 items-center">
                <label className="shrink-0 text-xs lg:text-2xl text-basic-gray-02">
                  Temos
                </label>
                <select
                  {...register("collaborators")}
                  className={`w-auto bg-transparent border-b outline-none text-xs lg:text-2xl text-basic-gray-01 ${
                    errors.collaborators
                      ? "border-error text-error"
                      : "border-basic-gray-01"
                  }`}
                >
                  <option value="selecione a quantidade">
                    selecione a quantidade
                  </option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-100">51-100</option>
                  <option value="100+">100+</option>
                </select>
              </div>
            </motion.div>

            {/* Segunda linha - Descrição */}
            <motion.div
              variants={itemFadeUp}
              className="text-[clamp(0.75rem,2.222vh,2.222vh)] flex flex-wrap items-start gap-2"
            >
              <label className="text-xs lg:text-2xl text-basic-gray-02 shrink-0 leading-relaxed">
                colaboradores e gostaríamos de falar sobre
              </label>
              <div className="flex items-end">
                <textarea
                  placeholder="breve descrição do seu projeto ou desafio"
                  rows={1}
                  cols={42}
                  {...register("description")}
                  onInput={handleTextareaInput}
                  className={`bg-transparent border-b outline-none text-xs lg:text-2xl placeholder:text-basic-gray-01 resize-none overflow-hidden ${
                    errors.description
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
              </div>
            </motion.div>

            {/* Email e Telefone - lado a lado no mobile */}
            <motion.div
              variants={itemFadeUp}
              className="text-[clamp(0.75rem,2.222vh,2.222vh)] flex flex-wrap gap-2 md:gap-0 md:mt-8"
            >
              <div className="flex gap-2 items-center">
                <label className="shrink-0 text-xs lg:text-2xl text-basic-gray-02">
                  Meu e-mail corporativo é
                </label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  size={14}
                  {...register("email")}
                  className={`w-auto bg-transparent border-b outline-none text-xs lg:text-2xl placeholder:text-basic-gray-01 ${
                    errors.email
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
              </div>

              <div className="flex gap-2 items-center">
                <label className="shrink-0 text-xs lg:text-2xl text-basic-gray-02">
                  e meu telefone é
                </label>
                <input
                  type="tel"
                  placeholder="+55 (11) 99999-9999"
                  size={20}
                  {...register("phone")}
                  className={`w-auto bg-transparent border-b outline-none text-xs lg:text-2xl placeholder:text-basic-gray-01 ${
                    errors.phone
                      ? "border-error placeholder:text-error"
                      : "border-basic-gray-01"
                  }`}
                />
              </div>
            </motion.div>

            {/* Botão Enviar */}
            <motion.div variants={itemFadeUp} className="flex mt-2 md:mt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex justify-between gap-2 pl-2 items-center bg-[#C6C4C4] text-black text-xs lg:text-2xl hover:bg-neutral-100 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Enviando..." : "Enviar"}
                <div className="md:w-12 h-6 w-6 md:h-12 bg-[#464646] flex items-center justify-center">
                  <ArrowUpRight color="#C6C4C4" />
                </div>
              </button>
            </motion.div>

            {/* Política de Privacidade */}
            <motion.p
              variants={itemFadeUp}
              className="text-xs md:text-[clamp(0.7rem,1.667vh,1.667vh)] text-[#737373] mt-4"
            >
              Ao clicar no botão &ldquo;Enviar&rdquo;, concordo com a <Link className="underline" href="">Política de Privacidade.</Link>
            </motion.p>
          </form>
        </GridItem>
      </GridContainer>
    </motion.div>
  );
}
