import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import GlassSurface from "../components/common/GlassSurface";
import AlertHistory from "../components/dashboard/AlertHistory";

function Alerts() {
  return (
    <PageContainer>
      <GlassSurface className="p-6 sm:p-8">
        <SectionHeader eyebrow="Alert history" title="SOS timeline" description="Review your recent emergency activations and delivery status in a cleaner, more focused timeline." />
        <div className="mt-8">
          <AlertHistory />
        </div>
      </GlassSurface>
    </PageContainer>
  );
}

export default Alerts;
