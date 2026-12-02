import { useState } from "react";
import styled from "styled-components";
import { AddCompanyForm } from "./AddCompanyForm";
import { AddProject, AddCompany, AddWarehouse, Cross } from "../common/Icons";
import { borderRadius, fontSize, fontWeight } from "../../styles/mixins";

export const AppInitPopCover = styled.div`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100vh;
  padding: 16px;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

export const AppInitPopInside = styled.div`
  position: relative;
  padding: 28px 26px;
  ${borderRadius("10px")}
  width: 500px;
  max-width: 100%;
  background: ${({ theme }) => theme.colors.white100};
  box-shadow: ${({ theme }) => theme.colors.shadow1};
`;

export const AppInitCloseBtn = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.gray100};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  & > svg {
    width: 14px;
    height: 14px;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.gray90};
  }
`;

export const AppSelectionInit = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;

  & > h2 {
    text-align: center;
    ${fontSize("17px")}
    ${fontWeight("600")}
    margin-bottom: 3px;
  }

  & > p {
    text-align: center;
    ${fontSize("13px")}
    ${fontWeight("500")}
    color: ${({ theme }) => theme.colors.gray60};
  }

  & > ul {
    display: flex;
    width: 100%;
    gap: 16px;
    justify-content: center;
    margin-top: 30px;

    & > li {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 30%;
      align-items: center;
      padding: 16px 14px;
      cursor: pointer;
      transition: transform 0.15s ease;
      ${borderRadius("6px")}

      &:hover {
        transform: translateY(-2px);
      }

      &:nth-child(1) {
        background: ${({ theme }) => theme.colors.green100};
        & > svg path {
          fill: ${({ theme }) => theme.colors.green40};
        }
      }

      &:nth-child(2) {
        background: ${({ theme }) => theme.colors.blue100};
        & > svg path {
          fill: ${({ theme }) => theme.colors.blue40};
        }
      }

      &:nth-child(3) {
        background: ${({ theme }) => theme.colors.magenta100};
        & > svg path {
          fill: ${({ theme }) => theme.colors.magenta40};
        }
      }

      & > svg {
        width: 50px;
        height: 50px;
      }

      & > p {
        text-align: center;
        ${fontSize("14px")}
        ${fontWeight("500")}
      }
    }
  }
`;

export const AddInitPop = ({ onClose }) => {
  const [companyPop, setCompanyPop] = useState(false);

  const handleCompanyPop = () => setCompanyPop(!companyPop);

  return (
    <AppInitPopCover onClick={onClose}>
      <AppInitPopInside onClick={(e) => e.stopPropagation()}>
        {onClose && (
          <AppInitCloseBtn
            type="button"
            aria-label="Close"
            onClick={onClose}
          >
            <Cross />
          </AppInitCloseBtn>
        )}
        {!companyPop && (
          <AppSelectionInit>
            <h2>If don't you know us? Please explore</h2>
            <p>Please select one of the options below:</p>
            <ul>
              <li>
                <AddProject />
                <p>
                  Start a <br />
                  New Project
                </p>
              </li>
              <li onClick={() => handleCompanyPop()}>
                <AddCompany />
                <p>
                  Register <br />a Company
                </p>
              </li>
              <li>
                <AddWarehouse />
                <p>
                  Set-up a <br />
                  Warehouse
                </p>
              </li>
            </ul>
          </AppSelectionInit>
        )}

        {companyPop && <AddCompanyForm closeBtn={handleCompanyPop} />}
      </AppInitPopInside>
    </AppInitPopCover>
  );
};
