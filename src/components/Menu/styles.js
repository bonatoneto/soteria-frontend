import styled from "styled-components";

export const OpenMenu = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  width: 100vw;
  height: 100vh;
  background: #737373;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 6em 3em;
  z-index: 999;
  overflow: hidden;
`;

export const MenuArea = styled.div`
  position: fixed;
  top: 56px;
  right: 48px;
  cursor: pointer;
  z-index: 1000;
`;

export const LeftOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const LeftOptionItem = styled.p`
  font-size: 20px;
  color: ${({ color }) => color || "#000"};
  height: 40px;
`;

export const RightOptions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  position: absolute;
  right: 158px;
`;

export const RightOptionItem = styled.p`
  font-size: 80px;
  color: #000;
  border-bottom: 1px solid #000;
  text-align: right;
  height: 101px;
  margin: 0;
  cursor: pointer;
  transition: color 0.3s;
  &:hover {
    color: #c6c4c4;
    border-bottom: 1px solid #c6c4c4;
  }
`;
