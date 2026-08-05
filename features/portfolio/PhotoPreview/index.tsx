"use client";

import Modal from "@components/Modal";
import useModal from "../../../hooks/useModal";

export interface PhotoPreviewProps {
  portfolio: string;
}
const PhotoPreview = () => {
  const { data, modal, setModal } =
    useModal<PhotoPreviewProps>("portfolio-modal");

  return (
    <Modal
      visible={modal}
      centered
      onBackgroundClick={() => setModal(false)}
      className="max-w-full max-h-[90vh]"
    >
      {data?.portfolio ? (
        <div className="relative w-full h-full">
          <img
            src={data.portfolio}
            alt="Portfolio preview"
            className="mx-auto max-h-[80vh] w-auto max-w-full rounded-3xl object-contain"
          />
        </div>
      ) : null}
    </Modal>
  );
};

export default PhotoPreview;
